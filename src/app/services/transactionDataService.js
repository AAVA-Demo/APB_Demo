(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
let cache=null;
this.fetchTransactions=function(filters){
let url=API_BASE;
const params=[];
if(filters){
if(filters.cardId)params.push('cardId='+filters.cardId);
if(filters.startDate)params.push('startDate='+filters.startDate);
if(filters.endDate)params.push('endDate='+filters.endDate);
}
if(params.length>0)url+='?'+params.join('&');
return $http.get(url).then(function(response){
cache=response.data;
return cache;
}).catch(function(error){
console.error('Error fetching transaction data:',error);
return $q.reject(error);
});
};
this.getCachedTransactions=function(){
return cache||[];
};
}]);
})();