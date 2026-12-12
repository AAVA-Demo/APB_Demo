(function(){
'use strict';
angular.module('creditCardDashboard').directive('creditSummary',[function(){
return{
restrict:'E',
scope:{kpis:'='},
template:'<div class="panel panel-info"><div class="panel-heading"><h4>Credit Summary</h4></div><div class="panel-body"><div class="row"><div class="col-xs-12 col-sm-6"><p><strong>Total Credit Limit:</strong> ${{kpis.totalCreditLimit | number:2}}</p><p><strong>Available Credit:</strong> ${{kpis.totalAvailableCredit | number:2}}</p></div><div class="col-xs-12 col-sm-6"><p><strong>Outstanding Amount:</strong> ${{kpis.totalOutstanding | number:2}}</p><p><strong>Utilization:</strong> {{kpis.totalCreditLimit>0?((kpis.totalOutstanding/kpis.totalCreditLimit)*100):0 | number:1}}%</p></div></div></div></div>'
};
}]);
})();