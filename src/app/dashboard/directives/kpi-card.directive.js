(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',[function(){
return{
restrict:'E',scope:{icon:'@',label:'@',value:'<',trend:'@'},template:`<div class="card kpi-card mb-3">
<div class="card-body">
<div class="d-flex justify-content-between align-items-center">
<div>
<h6 class="text-muted mb-1">{{label}}</h6>
<h3 class="mb-0">{{value | currency:'$':0}}</h3>
</div>
<div class="kpi-icon">
<i class="{{icon}}"></i>
</div>
</div>
<div ng-if="trend" class="mt-2">
<small class="text-{{trend==='up'?'success':'danger'}}">{{trend}}</small>
</div>
</div>
</div>`};
}]);
})();