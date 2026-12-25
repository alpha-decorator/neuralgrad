// Sends www.neuralgrad.com to the same page on neuralgrad.com.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = "neuralgrad.com";
    return Response.redirect(url.toString(), 301);
  },
};
