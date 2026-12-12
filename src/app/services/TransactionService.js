(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q',function($http,$q){
const API_BASE='https://api.creditcard.demo';
return{
getMonthlySpend:function(userId){
const deferred=$q.defer();
$http.get(API_BASE+'/transactions/monthly?userId='+userId)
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