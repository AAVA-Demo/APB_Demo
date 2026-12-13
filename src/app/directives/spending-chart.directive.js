(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',['$timeout',function($timeout){
return{restrict:'A',scope:{chartData:'=',chartType:'@'},link:function(scope,element,attrs){
var chartInstance=null;
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
function renderChart(){
if(chartInstance){
chartInstance.destroy();
}
if(!scope.chartData){
return;
}
var labels=[];
var data=[];
var backgroundColor=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(scope.chartType==='pie'){
angular.forEach(scope.chartData,function(val,key){
labels.push(key);
data.push(val.totalAmount||0);
});
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:backgroundColor}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.chartType==='line'){
if(Array.isArray(scope.chartData)){
angular.forEach(scope.chartData,function(item){
labels.push(item.month);
data.push(item.totalSpend||0);
});
}
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}});
}
}
scope.$watch('chartData',function(newVal,oldVal){
if(newVal){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();