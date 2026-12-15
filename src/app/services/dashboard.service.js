(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['CreditCardDataService','AuthService','$q',function(CreditCardDataService,AuthService,$q){
var vm=this;
vm.getKPIData=function(){
var deferred=$q.defer();
var userId=AuthService.getUserId();
CreditCardDataService.getAllCards(userId).then(function(cards){
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();