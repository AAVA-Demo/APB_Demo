(function(){
'use strict';
angular.module('cardManagement').factory('CardTransactionFactory',['$resource','API_CONFIG',function($resource,API_CONFIG){
return $resource(API_CONFIG.baseUrl+'/cards/:cardId/spending',{cardId:'@cardId'},{query:{method:'GET',isArray:false,timeout:API_CONFIG.timeout}});
}]);
})();