(function(){
'use strict';
angular.module('app.dashboard').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
template:`
<div class="card kpi-card mb-3">
<div class="card-body text-center">
<i class="{{icon}} fa-3x mb-3" style="color:#007bff;"></i>
<div class="kpi-label">{{label}}</div>
<div class="kpi-value">{{value | currency}}</div>
</div>
</div>
`
};
}]);
})();