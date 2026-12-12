(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.fetchTransactions=function(query){
var token=AuthService.getToken();
var params={userId:query.userId,page:query.page||1,pageSize:query.pageSize||20};
if(query.cardId)params.cardId=query.cardId;
if(query.startDate)params.startDate=query.startDate;
if(query.endDate)params.endDate=query.endDate;
if(query.category)params.category=query.category;
return $http.get('/api/transactions',{params:params,headers:{'Authorization':'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();