(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['ApiFactory','$q','CardMappingService',function(ApiFactory,$q,CardMappingService){
var self=this;
self.getTransactions=function(filter,page,pageSize){
var params={page:page||1,pageSize:pageSize||20};
if(filter){
if(filter.cardId){params.cardId=filter.cardId;}
if(filter.category){params.category=filter.category;}
if(filter.startDate){params.startDate=filter.startDate;}
if(filter.endDate){params.endDate=filter.endDate;}
if(filter.minAmount){params.minAmount=filter.minAmount;}
if(filter.maxAmount){params.maxAmount=filter.maxAmount;}
if(filter.searchText){params.searchText=filter.searchText;}
}
return ApiFactory.get('/transactions',params).then(function(data){
var transactions=data.transactions||[];
angular.forEach(transactions,function(txn){
txn.cardName=CardMappingService.getCardName(txn.cardId);
});
return{transactions:transactions,totalCount:data.totalCount||0,pageSize:data.pageSize||20,currentPage:data.currentPage||1};
},function(error){
return $q.reject(error);
});
};
}]);
})();