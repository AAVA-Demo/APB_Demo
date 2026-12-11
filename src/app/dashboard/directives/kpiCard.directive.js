(function(){
'use strict';
angular.module('dashboard.module').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@'},template:'<div class="kpi-card"><div style="font-size:40px">{{icon}}</div><div class="kpi-value">{{value|currency}}</div><div class="kpi-label">{{label}}</div></div>'};
}]);
})();