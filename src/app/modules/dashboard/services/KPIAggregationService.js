(function(){
'use strict';
angular.module('creditCardApp')
.service('KPIAggregationService',['ApiService','$q',function(ApiService,$q){
this.getKPIs=function(){
return ApiService.get('/dashboard/kpis').then(response=>{
const kpis=response.data;
const utilizationPercentage=kpis.totalCreditLimit>0?((kpis.outstandingAmount/kpis.totalCreditLimit)*100).toFixed(2):0;
return{kpis:kpis,utilizationPercentage:utilizationPercentage,cardCount:3};
}).catch(error=>{throw error;});
};
}]);
})();