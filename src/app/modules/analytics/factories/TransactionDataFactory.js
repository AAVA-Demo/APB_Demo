(function() {
'use strict';
angular.module('analyticsModule')
.factory('TransactionDataFactory', ['$resource', 'ApiGatewayService', function($resource, ApiGatewayService) {
var baseUrl = ApiGatewayService.getBaseUrl();
return $resource(baseUrl + '/transactions', {}, {
query: { method: 'GET', isArray: true, params: { startDate: '@startDate', endDate: '@endDate' } }
});
}]);
})();