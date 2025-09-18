import axios from 'axios';

export const commonAPI = async (httpRequest, url, reqBody, reqHeader) => {
  try {
    const config = {
      method: httpRequest,  // ✅ should be "method", not "methods"
      url,
      data: reqBody,
      headers: {
      
        ...reqHeader
      },
      withCredentials: true   // ✅ important for browser requests
    };

    const res = await axios(config);
    return res;
  } catch (err) {
    console.error("API Error:", err.response?.data || err.message);
    throw err;
  }
};