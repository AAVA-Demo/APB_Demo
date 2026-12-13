(function() {
'use strict';
angular.module('creditCardApp')
.service('ApiGatewayService', ['$window', function($window) {
var baseUrl = 'https://api.creditcard.demo/v1';
this.getBaseUrl = function() {
return baseUrl;
};
this.getHeaders = function() {
var token = $window.localStorage.getItem('authToken');
return {
'Content-Type': 'application/json',
'Authorization': 'Bearer ' + (token || '')
};
};
}]);
})();