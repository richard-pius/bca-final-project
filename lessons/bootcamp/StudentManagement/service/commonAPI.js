import axios from "axios";

export const commonAPI = async (httpMethod, URL, reqbody) => {
    let reqconfig = {
        method: httpMethod,
        url: URL,
        headers: { "Content-Type": "application/json" },
        data: reqbody
    };

    return await axios(reqconfig)
        .then((res) => res)
        .catch((err) => err);
};
