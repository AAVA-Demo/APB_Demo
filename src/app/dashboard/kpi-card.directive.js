(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{restrict:'E',scope:{kpiValue:'=',kpiLabel:'@',kpiIcon:'@'},template:'<div class="kpi-card"><div class="kpi-value">{{kpiValue|currency:"₹":0}}</div><div class="kpi-label">{{kpiLabel}}</div></div>'};
}]);
})();