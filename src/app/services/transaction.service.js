(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
return{
getTransactions:function(userId,dateRange){
const deferred=$q.defer();
$http.get(API_BASE,{params:{userId:userId,start:dateRange.start,end:dateRange.end}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();