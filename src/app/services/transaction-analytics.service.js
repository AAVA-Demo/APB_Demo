(function(){
'use strict';
angular.module('creditCardApp').service('TransactionAnalyticsService',['ApiFactory','$q',function(ApiFactory,$q){
this.getCategorizedTransactions=function(startDate,endDate){
var params={start:startDate,end:endDate};
return ApiFactory.get('/api/transactions/categorized',params).then(function(data){
return data.categories||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();