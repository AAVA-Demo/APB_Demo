(function(){
'use strict';
angular.module('creditCardApp')
.service('TransactionService',['TransactionDataService','UserProfileService','$q',function(TransactionDataService,UserProfileService,$q){
var self=this;
self.loadTransactions=function(filters){
return $q.all({
transactions:TransactionDataService.getTransactions(filters),
preferences:UserProfileService.getUserPreferences()
}).then(function(results){
return{
transactions:results.transactions.transactions||[],
pagination:{
totalCount:results.transactions.totalCount||0,
pageNumber:results.transactions.pageNumber||1,
pageSize:results.transactions.pageSize||20,
totalPages:results.transactions.totalPages||0
},
preferences:results.preferences
};
},function(error){
return $q.reject(error);
});
};
}]);
})();