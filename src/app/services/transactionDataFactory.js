(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('transactionCache');
const BASE_URL='/api/transactions';
return{
fetchTransactions:function(params){
const cacheKey='transactions_'+JSON.stringify(params);
const cached=cache.get(cacheKey);
if(cached)return $q.resolve(cached);
let url=BASE_URL+'?';
if(params.months)url+='months='+params.months;
if(params.cardId)url+='&cardId='+params.cardId;
if(params.startDate)url+='&startDate='+params.startDate;
if(params.endDate)url+='&endDate='+params.endDate;
return $http.get(url).then(function(response){
cache.put(cacheKey,response.data,{maxAge:300000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
fetchCategorizedTransactions:function(params){
const cacheKey='categorized_'+JSON.stringify(params);
const cached=cache.get(cacheKey);
if(cached)return $q.resolve(cached);
let url=BASE_URL+'/categorized?';
if(params.months)url+='months='+params.months;
if(params.startDate)url+='&startDate='+params.startDate;
if(params.endDate)url+='&endDate='+params.endDate;
return $http.get(url).then(function(response){
cache.put(cacheKey,response.data,{maxAge:300000});
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
clearCache:function(){
cache.removeAll();
}
};
}]);
})();