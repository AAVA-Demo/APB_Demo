(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var API_BASE='/api/transactions';
this.getTransactions=function(filters){
var url=API_BASE;
if(filters){
var params=[];
if(filters.startDate)params.push('startDate='+filters.startDate);
if(filters.endDate)params.push('endDate='+filters.endDate);
if(filters.cardId)params.push('cardId='+filters.cardId);
if(params.length>0)url+='?'+params.join('&');
}
return $http.get(url).then(function(response){
return response.data||[];
},function(error){
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
};
this.getTransactionsByCardId=function(cardId){
return this.getTransactions({cardId:cardId});
};
}]);
})();