(function(){
'use strict';
angular.module('creditCard.management').factory('CardDataFactory',['$resource','API_BASE_URL','API_ENDPOINTS',function($resource,API_BASE_URL,API_ENDPOINTS){
return $resource(API_BASE_URL+API_ENDPOINTS.cards+'/:cardId',{cardId:'@cardId'},{query:{method:'GET',isArray:true,cache:true},get:{method:'GET',cache:true}});
}]);
})();