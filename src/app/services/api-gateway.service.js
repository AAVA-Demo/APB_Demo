(function() {
  'use strict';
  angular.module('creditCardApp').service('ApiGatewayService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    const BASE_URL = '/api';
    const request = (method, endpoint, data) => {
      const config = {
        method: method,
        url: BASE_URL + endpoint,
        headers: { 'Authorization': 'Bearer ' + AuthService.getToken() },
        data: data
      };
      return $http(config).then(response => response.data).catch(error => {
        if (error.status === 401 || error.status === 403) {
          AuthService.logout();
          window.location.href = '#!/dashboard';
        }
        return $q.reject(error);
      });
    };
    this.get = (endpoint) => request('GET', endpoint);
    this.post = (endpoint, data) => request('POST', endpoint, data);
    this.put = (endpoint, data) => request('PUT', endpoint, data);
    this.delete = (endpoint) => request('DELETE', endpoint);
  }]);
})();