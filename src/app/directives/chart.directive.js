(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'=',chartId:'='},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(!newData||newData.length===0)return;
const ctx=document.getElementById(scope.chartId);
if(!ctx)return;
if(chartInstance){
chartInstance.destroy();
}
let chartConfig={};
if(scope.chartType==='line'){
chartConfig={type:'line',data:{labels:newData.map(function(d){return d.month;}),datasets:[{label:'Monthly Spend',data:newData.map(function(d){return d.totalSpend;}),borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false}};
}else if(scope.chartType==='bar'){
chartConfig={type:'bar',data:{labels:newData.map(function(d){return d.cardName;}),datasets:[{label:'Total Spend',data:newData.map(function(d){return d.totalSpend;}),backgroundColor:'#28a745'}]},options:{responsive:true,maintainAspectRatio:false}};
}else if(scope.chartType==='pie'){
chartConfig={type:'pie',data:{labels:newData.map(function(d){return d.category;}),datasets:[{data:newData.map(function(d){return d.totalSpend;}),backgroundColor:['#ff6384','#36a2eb','#ffce56','#4bc0c0','#9966ff','#ff9f40','#c9cbcf','#7cb342','#8e24aa']}]},options:{responsive:true,maintainAspectRatio:false}};
}
chartInstance=new Chart(ctx,chartConfig);
},true);
}
};
}]);
})();