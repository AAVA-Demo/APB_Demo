(function() {
'use strict';
angular.module('cardManagementModule')
.factory('CreditCardDataFactory', ['$resource', 'ApiGatewayService', function($resource, ApiGatewayService) {
var baseUrl = ApiGatewayService.getBaseUrl();
return $resource(baseUrl + '/cards/:cardId', { cardId: '@cardId' }, {
query: { method: 'GET', isArray: true },
get: { method: 'GET' }
});
}]);
})();