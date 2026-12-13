(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var cache=null,cacheTime=null,cacheTTL=300000;
this.getTransactions=function(params){
var key=JSON.stringify(params||{});
if(cache&&cache[key]&&cacheTime&&(Date.now()-cacheTime<cacheTTL))return $q.resolve(cache[key]);
return $http.get('/api/transactions',{params:params,headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){
if(!cache)cache={};
cache[key]=res.data;cacheTime=Date.now();return res.data;
});
};
this.getTransactionById=function(id){
return $http.get('/api/transactions/'+id,{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){return res.data;});
};
this.getCurrentMonthTransactions=function(){
return $http.get('/api/transactions/current-month',{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){return res.data;});
};
this.getMonthlySummary=function(){
return $http.get('/api/transactions/summary',{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){return res.data;});
};
}]);
})();