(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['ApiFactory','$q',function(ApiFactory,$q){
this.getMonthlySpend=function(){
return ApiFactory.get('/transactions/monthly').then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
this.getTransactions=function(filterCriteria){
var params={};
if(filterCriteria){
if(filterCriteria.cardId)params.cardId=filterCriteria.cardId;
if(filterCriteria.startDate)params.startDate=filterCriteria.startDate;
if(filterCriteria.endDate)params.endDate=filterCriteria.endDate;
if(filterCriteria.pageNumber)params.page=filterCriteria.pageNumber;
if(filterCriteria.pageSize)params.size=filterCriteria.pageSize;
}
return ApiFactory.get('/transactions',params).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();