(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['ApiFactory','$q',function(ApiFactory,$q){
this.getMonthlyTransactions=function(){
var currentMonth=new Date().toISOString().slice(0,7);
return ApiFactory.get('/api/transactions/monthly',{month:currentMonth}).then(function(data){
return data.transactions||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();