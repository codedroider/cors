function doGet(e) {
  return handleRequest(e, 'get');
}

function doPost(e) {
  return handleRequest(e, 'post');
}

function handleRequest(e, method) {
  const params = e.parameter || {};
  const targetUrl = params.url4this;

  if (!targetUrl) {
    return createJsonResponse({ error: 'Параметр url4this обязателен' });
  }

  const forwardParams = [];
  for (const key in params) {
    if (key !== 'url4this') {
      forwardParams.push(
        encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
      );
    }
  }

  let finalUrl = targetUrl;
  if (forwardParams.length > 0) {
    const separator = finalUrl.indexOf('?') !== -1 ? '&' : '?';
    finalUrl += separator + forwardParams.join('&');
  }

  const options = {
    method: method,
    muteHttpExceptions: true,
    followRedirects: true,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      'Sec-Ch-Ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"Windows"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1'
    }
  };

  if (method === 'post' && e.postData && e.postData.contents) {
    options.payload = e.postData.contents;
    if (e.postData.type) {
      options.contentType = e.postData.type;
    }
  }

  try {
    const response = UrlFetchApp.fetch(finalUrl, options);
    const contentText = response.getContentText();
    const headers = response.getAllHeaders();
    const contentType = (headers['Content-Type'] || headers['content-type'] || '').toLowerCase();

    let mimeType = ContentService.MimeType.TEXT;
    if (contentType.indexOf('application/json') !== -1) {
      mimeType = ContentService.MimeType.JSON;
    } else if (contentType.indexOf('xml') !== -1) {
      mimeType = ContentService.MimeType.XML;
    }

    return ContentService.createTextOutput(contentText).setMimeType(mimeType);
  } catch (err) {
    return createJsonResponse({
      error: err.toString(),
      requestedUrl: finalUrl
    });
  }
}

function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  return handleRequest(e, 'get');
}

function doPost(e) {
  return handleRequest(e, 'post');
}

function handleRequest(e, method) {
  const params = e.parameter || {};
  const targetUrl = params.url4this;

  if (!targetUrl) {
    return createJsonResponse({ error: 'Параметр url4this обязателен' });
  }

  const forwardParams = [];
  for (const key in params) {
    if (key !== 'url4this') {
      forwardParams.push(
        encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
      );
    }
  }

  let finalUrl = targetUrl;
  if (forwardParams.length > 0) {
    const separator = finalUrl.indexOf('?') !== -1 ? '&' : '?';
    finalUrl += separator + forwardParams.join('&');
  }

  const options = {
    method: method,
    muteHttpExceptions: true,
    followRedirects: true,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      'Sec-Ch-Ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"Windows"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1'
    }
  };

  if (method === 'post' && e.postData && e.postData.contents) {
    options.payload = e.postData.contents;
    if (e.postData.type) {
      options.contentType = e.postData.type;
    }
  }

  try {
    const response = UrlFetchApp.fetch(finalUrl, options);
    const contentText = response.getContentText();
    const headers = response.getAllHeaders();
    const contentType = (headers['Content-Type'] || headers['content-type'] || '').toLowerCase();

    let mimeType = ContentService.MimeType.TEXT;
    if (contentType.indexOf('application/json') !== -1) {
      mimeType = ContentService.MimeType.JSON;
    } else if (contentType.indexOf('xml') !== -1) {
      mimeType = ContentService.MimeType.XML;
    }

    return ContentService.createTextOutput(contentText).setMimeType(mimeType);
  } catch (err) {
    return createJsonResponse({
      error: err.toString(),
      requestedUrl: finalUrl
    });
  }
}

function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  return handleRequest(e, 'get');
}

function doPost(e) {
  return handleRequest(e, 'post');
}

function handleRequest(e, method) {
  const params = e.parameter || {};
  const targetUrl = params.url4this;

  if (!targetUrl) {
    return createJsonResponse({ error: 'Параметр url4this обязателен' });
  }

  const forwardParams = [];
  for (const key in params) {
    if (key !== 'url4this') {
      forwardParams.push(
        encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
      );
    }
  }

  let finalUrl = targetUrl;
  if (forwardParams.length > 0) {
    const separator = finalUrl.indexOf('?') !== -1 ? '&' : '?';
    finalUrl += separator + forwardParams.join('&');
  }

  const options = {
    method: method,
    muteHttpExceptions: true,
    followRedirects: true,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      'Sec-Ch-Ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"Windows"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1'
    }
  };

  if (method === 'post' && e.postData && e.postData.contents) {
    options.payload = e.postData.contents;
    if (e.postData.type) {
      options.contentType = e.postData.type;
    }
  }

  try {
    const response = UrlFetchApp.fetch(finalUrl, options);
    const contentText = response.getContentText();
    const headers = response.getAllHeaders();
    const contentType = (headers['Content-Type'] || headers['content-type'] || '').toLowerCase();

    let mimeType = ContentService.MimeType.TEXT;
    if (contentType.indexOf('application/json') !== -1) {
      mimeType = ContentService.MimeType.JSON;
    } else if (contentType.indexOf('xml') !== -1) {
      mimeType = ContentService.MimeType.XML;
    }

    return ContentService.createTextOutput(contentText).setMimeType(mimeType);
  } catch (err) {
    return createJsonResponse({
      error: err.toString(),
      requestedUrl: finalUrl
    });
  }
}

function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  return handleRequest(e, 'get');
}

function doPost(e) {
  return handleRequest(e, 'post');
}

function handleRequest(e, method) {
  const params = e.parameter || {};
  const targetUrl = params.url4this;

  if (!targetUrl) {
    return createJsonResponse({ error: 'Параметр url4this обязателен' });
  }

  const forwardParams = [];
  for (const key in params) {
    if (key !== 'url4this') {
      forwardParams.push(
        encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
      );
    }
  }

  let finalUrl = targetUrl;
  if (forwardParams.length > 0) {
    const separator = finalUrl.indexOf('?') !== -1 ? '&' : '?';
    finalUrl += separator + forwardParams.join('&');
  }

  const options = {
    method: method,
    muteHttpExceptions: true,
    followRedirects: true,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      'Sec-Ch-Ua': '"Chromium";v="134", "Not:A-Brand";v="24", "Google Chrome";v="134"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"Windows"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1'
    }
  };

  if (method === 'post' && e.postData && e.postData.contents) {
    options.payload = e.postData.contents;
    if (e.postData.type) {
      options.contentType = e.postData.type;
    }
  }

  try {
    const response = UrlFetchApp.fetch(finalUrl, options);
    const contentText = response.getContentText();
    const headers = response.getAllHeaders();
    const contentType = (headers['Content-Type'] || headers['content-type'] || '').toLowerCase();

    let mimeType = ContentService.MimeType.TEXT;
    if (contentType.indexOf('application/json') !== -1) {
      mimeType = ContentService.MimeType.JSON;
    } else if (contentType.indexOf('xml') !== -1) {
      mimeType = ContentService.MimeType.XML;
    }

    return ContentService.createTextOutput(contentText).setMimeType(mimeType);
  } catch (err) {
    return createJsonResponse({
      error: err.toString(),
      requestedUrl: finalUrl
    });
  }
}

function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
