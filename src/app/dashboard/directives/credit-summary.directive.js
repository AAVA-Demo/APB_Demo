(function(){
'use strict';
angular.module('creditCardDashboard').directive('creditSummary',function(){
return{
restrict:'E',
scope:{totalLimit:'=',availableCredit:'='},
template:'<div class="kpi-card"><h3>Credit Summary</h3><p>Total Limit: {{totalLimit | currency}}</p><p>Available: {{availableCredit | currency}}</p></div>'
};
});
})();