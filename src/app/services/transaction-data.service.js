(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api';
const cache={data:null,timestamp:null,TTL:600000};
return{
getTransactions:function(params){
const now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<cache.TTL){
return $q.resolve(cache.data);
}
const queryString=params?`?startDate=${params.startDate}&endDate=${params.endDate}`:'';
return $http.get(`${API_BASE}/transactions${queryString}`,{headers:{'Authorization':'Bearer '+AuthService.getToken()}})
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