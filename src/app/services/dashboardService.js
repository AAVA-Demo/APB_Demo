(function(){
'use strict';
angular.module('creditCardApp').factory('DashboardService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/dashboard';
let cache=null;
let cacheTime=null;
const CACHE_TTL=300000;
const service={
getKPIs:function(forceRefresh){
const now=Date.now();
if(!forceRefresh&&cache&&cacheTime&&(now-cacheTime<CACHE_TTL)){
return $q.resolve(cache);
}
const deferred=$q.defer();
$http.get(API_BASE+'/kpis',{headers:AuthService.getAuthHeaders()}).then(function(response){
cache=response.data;
cacheTime=Date.now();
deferred.resolve(cache);
},function(error){
if(cache){
deferred.resolve(cache);
}else{
deferred.reject(error);
}
});
return deferred.promise;
},
clearCache:function(){
cache=null;
cacheTime=null;
}
};
return service;
}]);
})();