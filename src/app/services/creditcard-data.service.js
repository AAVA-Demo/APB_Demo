(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api';
const cache={data:null,timestamp:null,TTL:120000};
return{
getAllCards:function(){
const now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<cache.TTL){
return $q.resolve(cache.data);
}
return $http.get(`${API_BASE}/creditcards`,{headers:{'Authorization':'Bearer '+AuthService.getToken()}})
.then(function(response){
cache.data=response.data;
cache.timestamp=now;
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
};
}]);
})();