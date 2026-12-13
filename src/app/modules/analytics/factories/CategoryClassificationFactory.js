(function() {
'use strict';
angular.module('analyticsModule')
.factory('CategoryClassificationFactory', ['$resource', 'ApiGatewayService', function($resource, ApiGatewayService) {
var baseUrl = ApiGatewayService.getBaseUrl();
return $resource(baseUrl + '/spending/categories', {}, {
query: { method: 'GET', isArray: true, params: { startDate: '@startDate', endDate: '@endDate' } }
});
}]);
})();