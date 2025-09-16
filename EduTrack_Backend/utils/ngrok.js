const ngrok = require('ngrok');

class NgrokService {
  constructor() {
    this.ngrokUrl = null;
  }

  async startTunnel(port) {
    try {
      this.ngrokUrl = await ngrok.connect({
        addr: port,
        authtoken: process.env.NGROK_AUTH_TOKEN,
        region: 'us',
      });
      
      console.log(`Ngrok tunnel created: ${this.ngrokUrl}`);
      return this.ngrokUrl;
    } catch (error) {
      console.error('Error creating ngrok tunnel:', error);
      throw error;
    }
  }

  async stopTunnel() {
    if (this.ngrokUrl) {
      await ngrok.disconnect();
      await ngrok.kill();
      this.ngrokUrl = null;
      console.log('Ngrok tunnel stopped');
    }
  }

  getUrl() {
    return this.ngrokUrl;
  }
}

module.exports = new NgrokService();