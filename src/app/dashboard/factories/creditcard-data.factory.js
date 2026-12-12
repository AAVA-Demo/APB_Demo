(function(){
'use strict';
angular.module('creditCardDashboard').factory('CreditCardDataFactory',['$resource','API_CONFIG',function($resource,API_CONFIG){
return $resource(API_CONFIG.baseUrl+API_CONFIG.endpoints.creditCards+'/:cardId',{cardId:'@cardId'},{query:{method:'GET',isArray:true,cache:true}});
}]);
})();