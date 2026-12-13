(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardRepositoryService',['$http','$q','$cacheFactory','AuthService',function($http,$q,$cacheFactory,AuthService){
const API_BASE='/api';
const cache=$cacheFactory('cardCache');
const CACHE_KEY='userCards';
const CACHE_TTL=300000;
return{
getUserCards:function(){
const cached=cache.get(CACHE_KEY);
if(cached&&cached.timestamp&&(Date.now()-cached.timestamp)<CACHE_TTL){
return $q.resolve(cached.data);
}
const userId=AuthService.getUserId();
return $http.get(`${API_BASE}/users/${userId}/creditcards`,{headers:{'Authorization':'Bearer '+AuthService.getToken()}})
.then(function(response){
cache.put(CACHE_KEY,{data:response.data,timestamp:Date.now()});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
clearCache:function(){
cache.remove(CACHE_KEY);
}
};
}]);
})();