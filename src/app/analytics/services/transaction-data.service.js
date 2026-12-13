(function(){
'use strict';
angular.module('analyticsModule').service('TransactionDataService',['$http','$q',function($http,$q){
var self=this;
self.getTransactionsByCategory=function(category){
return $http.get('/api/transactions',{params:{category:category}}).then(function(response){
return response.data||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();