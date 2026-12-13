(function() {
'use strict';
angular.module('cardManagementModule')
.factory('TransactionServiceFactory', ['$resource', 'ApiGatewayService', function($resource, ApiGatewayService) {
var baseUrl = ApiGatewayService.getBaseUrl();
return $resource(baseUrl + '/transactions', { cardId: '@cardId' }, {
getCardTransactions: { method: 'GET', isArray: true, params: { cardId: '@cardId' } }
});
}]);
})();