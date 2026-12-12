(function(){
'use strict';
angular.module('creditCard.analytics').factory('TransactionApiFactory',['$resource','API_BASE_URL','API_ENDPOINTS',function($resource,API_BASE_URL,API_ENDPOINTS){
return $resource(API_BASE_URL+API_ENDPOINTS.transactions,{},{getTransactions:{method:'GET',isArray:true}});
}]);
})();