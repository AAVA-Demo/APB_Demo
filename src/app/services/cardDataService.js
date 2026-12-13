(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var cache=null,cacheTime=null,cacheTTL=30000;
this.getAllCards=function(){
if(cache&&cacheTime&&(Date.now()-cacheTime<cacheTTL))return $q.resolve(cache);
return $http.get('/api/cards',{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){
cache=res.data;cacheTime=Date.now();return cache;
},function(err){return $q.reject(err);});
};
this.getCardById=function(id){
return $http.get('/api/cards/'+id,{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){return res.data;});
};
}]);
})();