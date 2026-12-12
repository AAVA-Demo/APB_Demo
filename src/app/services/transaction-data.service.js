(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
this.fetchTransactions=function(page,size,filters){
const deferred=$q.defer();
let url=API_BASE+'?page='+page+'&size='+size;
if(filters){
if(filters.cardIds&&filters.cardIds.length){
url+='&cardId='+filters.cardIds.join(',');
}
if(filters.dateRange&&filters.dateRange.startDate){
url+='&startDate='+filters.dateRange.startDate.toISOString();
}
if(filters.dateRange&&filters.dateRange.endDate){
url+='&endDate='+filters.dateRange.endDate.toISOString();
}
if(filters.categories&&filters.categories.length){
url+='&category='+filters.categories.join(',');
}
if(filters.searchText){
url+='&search='+encodeURIComponent(filters.searchText);
}
}
$http.get(url).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.fetchTransactionById=function(transactionId){
const deferred=$q.defer();
$http.get(API_BASE+'/'+transactionId).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();