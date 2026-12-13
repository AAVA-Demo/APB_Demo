(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('transactionCache');
var API_BASE='/api';
this.getCategorySpending=function(){
var cacheKey='categorySpending';
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE+'/analytics/category').then(function(response){
cache.put(cacheKey,response.data,{maxAge:90000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
this.getMonthlyTrends=function(){
var cacheKey='monthlyTrends';
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(API_BASE+'/analytics/monthly').then(function(response){
cache.put(cacheKey,response.data,{maxAge:90000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
this.getTransactionsByCategory=function(category){
return $http.get(API_BASE+'/transactions',{params:{category:category}}).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();