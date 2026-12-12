(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiCard',function(){
return{
restrict:'E',
scope:{icon:'@',label:'@',value:'=',format:'@'},
template:'<div class="kpi-card"><div class="kpi-icon">{{icon}}</div><div class="kpi-label">{{label}}</div><div class="kpi-value">{{formattedValue}}</div></div>',
link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.formattedValue='$'+(newVal||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
}else{
scope.formattedValue=(newVal||0).toLocaleString();
}
});
}
};
});
})();