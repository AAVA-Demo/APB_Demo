(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{
label:'@',
value:'=',
icon:'@',
format:'@'
},
template:'<div class="kpi-card">'+
'<h3>{{label}}</h3>'+
'<div class="value">{{formattedValue}}</div>'+
'<div class="label">Last updated: {{lastUpdate}}</div>'+
'</div>',
link:function(scope,element,attrs){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.formattedValue='$'+(newVal||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
}else if(scope.format==='number'){
scope.formattedValue=(newVal||0).toLocaleString('en-US');
}else{
scope.formattedValue=newVal||0;
}
});
scope.lastUpdate=new Date().toLocaleTimeString();
}
};
}]);
})();