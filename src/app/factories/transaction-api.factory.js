(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q',function($http,$q){
const baseUrl='/api/transactions';
return{
getTransactions:function(params){
return $http({method:'GET',url:baseUrl,params:params});
},
getTransactionById:function(transactionId){
return $http.get(baseUrl+'/'+transactionId);
},
searchTransactions:function(params){
return $http({method:'GET',url:baseUrl+'/search',params:params});
},
getAnalyticsData:function(){
return $http.get(baseUrl+'/analytics');
}
};
}]);
})();