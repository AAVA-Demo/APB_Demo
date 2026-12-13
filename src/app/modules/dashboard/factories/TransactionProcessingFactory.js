(function() {
'use strict';
angular.module('dashboardModule')
.factory('TransactionProcessingFactory', ['$resource', 'ApiGatewayService', function($resource, ApiGatewayService) {
var baseUrl = ApiGatewayService.getBaseUrl();
return $resource(baseUrl + '/transactions/monthly', {}, {
query: { method: 'GET', isArray: true }
});
}]);
})();