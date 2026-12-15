(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','$filter',function($http,$q,$filter){
var API_BASE='/api';
var cache={};
this.getTransactions=function(page,pageSize,filters){
page=page||1;
pageSize=pageSize||20;
var params={page:page,size:pageSize};
if(filters){
if(filters.cardId)params.cardId=filters.cardId;
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
}
return $http.get(API_BASE+'/transactions',{params:params}).then(function(response){
var data=response.data||{};
return {
transactions:data.transactions||[],
totalCount:data.totalCount||0,
currentPage:page,
pageSize:pageSize,
hasMore:(data.totalCount||0)>(page*pageSize)
};
},function(error){
return $q.reject(error);
});
};
this.getTransactionById=function(id){
return $http.get(API_BASE+'/transactions/'+id).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
this.filterTransactions=function(transactions,filters){
if(!filters)return transactions;
var filtered=transactions;
if(filters.cardId){
filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters.minAmount){
filtered=filtered.filter(function(t){return t.amount>=filters.minAmount;});
}
if(filters.maxAmount){
filtered=filtered.filter(function(t){return t.amount<=filters.maxAmount;});
}
return filtered;
};
}]);
})();