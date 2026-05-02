import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class WebEngageClient {
  constructor() {
    this.licenseCode = process.env.WEBENGAGE_LICENSE_CODE;
    this.apiKey = process.env.WEBENGAGE_API_KEY;
    this.apiHost = process.env.WEBENGAGE_API_HOST;

    if (!this.licenseCode || !this.apiKey || !this.apiHost) {
      throw new Error('WebEngage credentials missing. Check .env file.');
    }

    this.client = axios.create({
      baseURL: `${this.apiHost}/v1/accounts/${this.licenseCode}`,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Create or update a user in WebEngage
   */
  async upsertUser(userId, attributes) {
    try {
      const response = await this.client.post('/users', {
        userId,
        ...attributes,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return this._handleError(error, 'upsertUser');
    }
  }

  /**
   * Track a user event
   */
  async trackEvent(userId, eventName, eventData = {}) {
    try {
      const response = await this.client.post('/events', {
        userId,
        event: eventName,
        eventData,
        timestamp: new Date().toISOString(),
      });
      return { success: true, data: response.data };
    } catch (error) {
      return this._handleError(error, 'trackEvent');
    }
  }

  /**
   * Get user details
   */
  async getUser(userId) {
    try {
      const response = await this.client.get(`/users/${userId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return this._handleError(error, 'getUser');
    }
  }

  /**
   * Send a transactional campaign to a user
   */
  async sendTransactionalCampaign(userId, campaignName, templateData = {}) {
    try {
      const response = await this.client.post('/transaction', {
        userId,
        campaignName,
        templateData,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return this._handleError(error, 'sendTransactionalCampaign');
    }
  }

  /**
   * Track bulk users
   */
  async bulkUpsertUsers(users) {
    try {
      const response = await this.client.post('/users', users);
      return { success: true, data: response.data };
    } catch (error) {
      return this._handleError(error, 'bulkUpsertUsers');
    }
  }

  /**
   * Health check - verify API connectivity
   */
  async healthCheck() {
    try {
      const response = await this.client.get('/users');
      return { success: true, message: 'WebEngage API is connected' };
    } catch (error) {
      return { success: false, message: `Connection failed: ${error.message}` };
    }
  }

  /**
   * Internal error handler
   */
  _handleError(error, operation) {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;

    console.error(`[WebEngage Error - ${operation}]`, {
      status,
      message,
      data: error.response?.data,
    });

    return {
      success: false,
      error: message,
      status,
      operation,
    };
  }
}

export default WebEngageClient;
