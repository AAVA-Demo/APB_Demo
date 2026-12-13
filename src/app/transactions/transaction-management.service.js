(function(){
'use strict';
angular.module('creditCardApp').service('TransactionManagementService',['$q','TransactionDataService','CreditCardService',function($q,TransactionDataService,CreditCardService){
var self=this;
self.getTransactions=function(userId,page,pageSize,filter){
var deferred=$q.defer();
TransactionDataService.fetchTransactions(userId,page,pageSize,filter).then(function(data){
var transactions=data.transactions||[];
CreditCardService.enrichWithCardDetails(transactions).then(function(enriched){
deferred.resolve({transactions:enriched,totalCount:data.totalCount,pageNumber:data.pageNumber,pageSize:data.pageSize,hasMore:data.hasMore});
},function(error){
deferred.resolve({transactions:transactions,totalCount:data.totalCount,pageNumber:data.pageNumber,pageSize:data.pageSize,hasMore:data.hasMore});
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();