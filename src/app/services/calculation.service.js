(function(){
'use strict';
angular.module('creditCardApp').service('CalculationService',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){this.calculateMetrics=function(){return $http.post(API_CONFIG.baseUrl+'/api/calculate',{},{ timeout:API_CONFIG.timeout}).then(function(response){return{totalCreditLimit:response.data.totalCreditLimit||0,availableCredit:response.data.availableCredit||0,outstandingAmount:response.data.outstandingAmount||0};}).catch(function(error){return $q.reject(error);});};}]);
})();