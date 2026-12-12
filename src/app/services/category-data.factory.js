(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryDataFactory',['$http','$q',function($http,$q){
var baseUrl='/api/transactions/categorized';
return{
fetchCategorizedTransactions:function(userId,dateRange){
var deferred=$q.defer();
var params='userId='+userId+'&from='+dateRange.startDate+'&to='+dateRange.endDate;
$http.get(baseUrl+'?'+params).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();