(function(){
'use strict';
angular.module('creditCardApp').service('transactionService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
this.getTransactions=function(filters){
let url=API_BASE;
const params=[];
if(filters){
if(filters.cardId)params.push('cardId='+filters.cardId);
if(filters.startDate)params.push('startDate='+filters.startDate);
if(filters.endDate)params.push('endDate='+filters.endDate);
if(filters.status)params.push('status='+filters.status);
}
if(params.length>0)url+='?'+params.join('&');
return $http.get(url).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
};
this.getTransactionById=function(id){
return $http.get(API_BASE+'/'+id).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching transaction detail:',error);
return $q.reject(error);
});
};
}]);
})();