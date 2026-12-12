(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiMetric',function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@',format:'@'},
template:'<div class="kpi-metric"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{formatValue(value)}}</div></div></div>',
link:function(scope){
scope.formatValue=function(val){
if(scope.format==='currency'){
return'$'+val.toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
}else if(scope.format==='percent'){
return val.toFixed(2)+'%';
}
return val;
};
}
};
});
})();