(function(){
'use strict';
angular.module('portfolioManagement').factory('CardRepositoryFactory',['$resource','$cacheFactory','API_CONFIG',function($resource,$cacheFactory,API_CONFIG){
const cache=$cacheFactory('cardCache');
return $resource(API_CONFIG.baseUrl+API_CONFIG.endpoints.userCards,{userId:'@userId'},{query:{method:'GET',isArray:true,cache:cache}});
}]);
})();