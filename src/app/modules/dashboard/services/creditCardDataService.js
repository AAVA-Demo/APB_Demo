(function(){
'use strict';
angular.module('dashboardModule').service('CreditCardDataService',['$http','$q',function($http,$q){
const svc=this;
svc.getBalances=function(){
return $http.get('/api/cards/balances').then(function(response){
return response.data;
},function(err){
return $q.reject(err);
});
};
}]);
})();