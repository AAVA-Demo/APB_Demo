(function(){
'use strict';
angular.module('cardManagement').service('CardRepositoryService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var service=this;
var apiEndpoint='/api/cards';
var cache=$cacheFactory('cardCache');
var cacheTTL=300000;
service.getAllCards=function(){
var cachedData=cache.get('allCards');
var cacheTime=cache.get('allCards_time');
if(cachedData && cacheTime && (Date.now()-cacheTime<cacheTTL)){
return $q.resolve(cachedData);
}
return $http.get(apiEndpoint).then(function(response){
cache.put('allCards',response.data);
cache.put('allCards_time',Date.now());
return response.data;
}).catch(function(err){
return $q.reject(err);
});
};
}]);
})();